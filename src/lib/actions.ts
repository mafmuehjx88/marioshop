
"use server";

import { z } from "zod";
import * as fs from 'fs/promises';
import path from 'path';
import type { ProductUpdate, StaticImageUpdate } from "./types";
import { generateOrderId } from "./utils";

export async function sendTelegramNotification(message: string) {
  const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;
  
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    console.error("Telegram Bot Token or Chat ID is not configured in Environment Variables.");
    return;
  }

  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'Markdown',
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Telegram API error:', errorData);
      throw new Error(`Telegram API Error: ${errorData.description}`);
    }
  } catch (error) {
    console.error('Failed to send Telegram notification:', error);
    // We don't re-throw the error to prevent the client-side purchase from failing.
  }
}

// This function now accepts a base64 encoded image string.
export async function sendTopUpTelegramNotification({ caption, photoBase64 }: { caption: string, photoBase64: string }) {
    const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
    const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
        console.error("Telegram Bot Token or Chat ID is not configured in Environment Variables.");
        throw new Error("Server configuration error for Telegram.");
    }
    
    // Convert base64 to a Buffer
    const base64Data = photoBase64.split(';base64,').pop();
    if (!base64Data) {
        throw new Error("Invalid base64 image data.");
    }
    const photoBuffer = Buffer.from(base64Data, 'base64');

    const formData = new FormData();
    formData.append('chat_id', TELEGRAM_CHAT_ID);
    formData.append('caption', caption);
    formData.append('parse_mode', 'Markdown');
    // Append the photo as a blob
    formData.append('photo', new Blob([photoBuffer]), 'screenshot.png');

    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendPhoto`;

    try {
        const response = await fetch(url, {
            method: 'POST',
            body: formData,
            // No 'Content-Type' header, fetch will set it automatically for FormData
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('Telegram API error:', errorData);
            throw new Error(`Telegram API Error: ${errorData.description}`);
        }
        return { success: true };
    } catch (error) {
        console.error('Failed to send Telegram photo notification:', error);
        throw error; // Re-throw to be caught by the client
    }
}


/**
 * Checks the MLBB player name using an external API.
 * @param userId The player's User ID.
 * @param serverId The player's Server ID.
 * @returns An object with success status and the player's name or an error message.
 */
export async function checkMlbbPlayerName(userId: string, serverId: string): Promise<{ success: boolean; data: any }> {
    if (!userId || !serverId) {
        return { success: false, data: { error_msg: "User ID and Server ID are required." } };
    }
    
    // IMPORTANT: This external API is for demonstration. In a real application, 
    // you should use a reliable, authenticated API provider.
    const apiUrl = `https://gateway.irvankede.com/v1/data/ml?id=${userId}&zone=${serverId}`;
    
    try {
        const response = await fetch(apiUrl, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            },
            // Add a timeout to the fetch request
            signal: AbortSignal.timeout(5000) // 5 seconds timeout
        });

        if (!response.ok) {
            // Try to parse the error response from the API provider
            const errorData = await response.json().catch(() => ({ error_msg: 'Player not found or API error.' }));
            return { success: false, data: errorData };
        }

        const data = await response.json();
        
        // The API returns a 'nama' field for the player name.
        if (data && data.nama) {
            return { success: true, data: { name: data.nama } };
        } else {
            return { success: false, data: { error_msg: data.message || "Player not found." } };
        }

    } catch (error: any) {
        console.error("MLBB Player Name Check API Error:", error);
        if (error.name === 'TimeoutError') {
             return { success: false, data: { error_msg: "Verification timed out. Please try again." } };
        }
        // Throw the error to be caught by the client-side try-catch
        throw new Error("An unexpected error occurred while checking the player name.");
    }
}

/**
 * Checks the PUBG player name using an external API.
 * @param userId The player's ID.
 * @returns An object with success status and the player's name or an error message.
 */
export async function checkPubgPlayerName(userId: string): Promise<{ success: boolean; data: any }> {
    if (!userId) {
        return { success: false, data: { error_msg: "Player ID is required." } };
    }
    
    const apiUrl = `https://gateway.irvankede.com/v1/data/pubg?id=${userId}`;
    
    try {
        const response = await fetch(apiUrl, {
            method: 'GET',
            headers: { 'Accept': 'application/json' },
            signal: AbortSignal.timeout(5000) // 5 seconds timeout
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({ error_msg: 'Player not found or API error.' }));
            return { success: false, data: errorData };
        }

        const data = await response.json();
        
        if (data && data.nama) {
            return { success: true, data: { name: data.nama } };
        } else {
            return { success: false, data: { error_msg: data.message || "Player not found." } };
        }

    } catch (error: any) {
        console.error("PUBG Player Name Check API Error:", error);
        if (error.name === 'TimeoutError') {
             return { success: false, data: { error_msg: "Verification timed out. Please try again." } };
        }
        throw new Error("An unexpected error occurred while checking the player name.");
    }
}

// WARNING: This is an experimental and potentially unsafe function.
// It directly modifies a source code file on the server.
// This should only be used in a trusted environment.
export async function updateProductData(productUpdate: ProductUpdate) {
  const filePath = path.join(process.cwd(), 'src', 'lib', 'data.ts');
  
  try {
    const fileContent = await fs.readFile(filePath, 'utf-8');

    // If gameId exists, it's a new product, otherwise it's an update
    if (productUpdate.gameId) {
        // Add new product
        const newProductString = `
  { id: '${productUpdate.id}', gameId: '${productUpdate.gameId}', name: '${productUpdate.name}', category: '${productUpdate.category}', price: ${productUpdate.price}, vipPrice: ${productUpdate.vipPrice || 'undefined'}, image: '${productUpdate.image}' },`;

        const productsArrayEnd = fileContent.lastIndexOf('];');
        if (productsArrayEnd === -1) {
            throw new Error("Could not find the end of the products array '];' in data.ts");
        }
        
        const newFileContent = fileContent.slice(0, productsArrayEnd) + newProductString + fileContent.slice(productsArrayEnd);
        await fs.writeFile(filePath, newFileContent, 'utf-8');

    } else {
        // Update existing product
        const productRegex = new RegExp(`({[^{}]*id:(\\s)*'${productUpdate.id}'[^{}]*})`, 's');
        let matchFound = false;
        
        const newFileContent = fileContent.replace(productRegex, (match) => {
            matchFound = true;
            
            let updatedMatch = match;
            
            updatedMatch = updatedMatch.replace(/name: '.*?'/, `name: '${productUpdate.name}'`);
            updatedMatch = updatedMatch.replace(/category: '.*?'/, `category: '${productUpdate.category}'`);
            updatedMatch = updatedMatch.replace(/price: [\d\.]+/, `price: ${productUpdate.price}`);
            
            // Handle optional vipPrice
            if (productUpdate.vipPrice !== undefined) {
                if (/vipPrice: [\d\.]+/.test(updatedMatch)) {
                    updatedMatch = updatedMatch.replace(/vipPrice: [\d\.]+/, `vipPrice: ${productUpdate.vipPrice}`);
                } else {
                     updatedMatch = updatedMatch.replace(/, image:/, `, vipPrice: ${productUpdate.vipPrice}, image:`);
                }
            } else {
                updatedMatch = updatedMatch.replace(/,?\s*vipPrice: [\d\.]+/, '');
                 updatedMatch = updatedMatch.replace(/vipPrice: undefined,/, '');
            }
            
            // Update image only if a new one is provided
            if (productUpdate.image) {
                const escapedImage = productUpdate.image.replace(/'/g, "\\'");
                updatedMatch = updatedMatch.replace(/image: '.*?'/, `image: '${escapedImage}'`);
            }

            return updatedMatch;
        });

        if (!matchFound) {
          throw new Error(`Product with ID '${productUpdate.id}' not found in data.ts`);
        }
        
        await fs.writeFile(filePath, newFileContent, 'utf-8');
    }
    
    return { success: true };

  } catch (error) {
    console.error('Failed to update product data file:', error);
    throw new Error('Server failed to update product data.');
  }
}

export async function deleteProductData(productId: string) {
    const filePath = path.join(process.cwd(), 'src', 'lib', 'data.ts');
    try {
        const fileContent = await fs.readFile(filePath, 'utf-8');
        const productRegex = new RegExp(`\\s*{\\s*id: '${productId}'.*?},?`, 's');

        if (!productRegex.test(fileContent)) {
            throw new Error(`Product with ID '${productId}' not found for deletion.`);
        }

        const newFileContent = fileContent.replace(productRegex, '');
        await fs.writeFile(filePath, newFileContent, 'utf-8');
        return { success: true };
    } catch (error) {
        console.error('Failed to delete product data from file:', error);
        throw new Error('Server failed to delete product data.');
    }
}


export async function updateStaticImageData(imageUpdate: StaticImageUpdate) {
  const filePath = path.join(process.cwd(), 'src', 'lib', 'data.ts');
  
  try {
    const fileContent = await fs.readFile(filePath, 'utf-8');

    const imageRegex = new RegExp(`'${imageUpdate.key}':\\s*{[^}]*imageUrl: '.*?'[^}]*}`, 's');
    let matchFound = false;

    const newFileContent = fileContent.replace(imageRegex, (match) => {
        matchFound = true;
        const escapedImage = imageUpdate.imageUrl.replace(/'/g, "\\'");
        return match.replace(/imageUrl: '.*?'/, `imageUrl: '${escapedImage}'`);
    });

    if (!matchFound) {
        throw new Error(`Image with key '${imageUpdate.key}' not found in data.ts`);
    }
    
    await fs.writeFile(filePath, newFileContent, 'utf-8');
    
    return { success: true };

  } catch (error) {
    console.error('Failed to update static image data file:', error);
    throw new Error('Server failed to update static image data.');
  }
}

# Application Deployment Guide

This project can be deployed in two ways:
1.  **As a Website (using Vercel)**: This makes your application accessible via a public URL on the internet.
2.  **As a Mobile App (Android .apk)**: This packages your application into a file that can be installed on Android phones.

**IMPORTANT:** Building the mobile app requires a **desktop computer** (Windows, Mac, or Linux). It cannot be done from a phone.

---

## Part 1: Deploying as a Website (Recommended for Sharing)

The AI assistant's role is to help you create and modify the application's code. The AI **does not** handle the deployment process. You are responsible for deploying the finished code using the steps below.

### Deployment Steps with Vercel

Vercel is the creator of Next.js and provides the most seamless deployment experience.

1.  **Push Your Code to a GitHub Repository:**
    *   If your code is not yet on GitHub, you need to use a computer with `git` installed to upload it.
    *   Go to [GitHub.com](https://github.com) and create a new, empty repository.
    *   Download your project code to your computer.
    *   In your computer's terminal, run the following commands:
        ```bash
        # Make sure you are in your project's root directory
        git init -b main
        git add .
        git commit -m "Initial commit of the Mario Game Shop application"
        git remote add origin <YOUR_GITHUB_REPO_URL>
        git push -u origin main
        ```

2.  **Deploy to Vercel:**
    *   Go to [Vercel.com](https://vercel.com/signup) and sign up with your GitHub account.
    *   From your dashboard, click "Add New... > Project".
    *   Find your GitHub repository and click "Import".
    *   **Crucially, you must add your secret keys (Environment Variables)** for the live application to work. Go to the "Environment Variables" section in the project settings and add:
        *   `TELEGRAM_BOT_TOKEN`
        *   `TELEGRAM_CHAT_ID`
        *   `GEMINI_API_KEY`
    *   Click the "Deploy" button.

3.  **Access Your Live Site:**
    *   Vercel will build and deploy your site. Once complete, you will be given a public URL.

---

## Part 2: Building the Android Mobile App (.apk file)

**Reminder: All steps below must be performed on a computer.**

### Step 1: Download Your Project Code

First, you need to get all your project code from this web editor onto your computer.
1.  Click the "Download ZIP" button in this editor to save the entire project as a `.zip` file.
2.  Unzip the file on your computer.

### Step 2: Set Up Your Computer for Android Development

This is a one-time setup. If you have already done this for other projects, you can skip to Step 3.

1.  **Install Node.js:**
    *   Go to the [Node.js website](https://nodejs.org/).
    *   Download and install the **LTS** version.

2.  **Install Android Studio:**
    *   Go to the [Android Studio website](https://developer.android.com/studio).
    *   Download and install Android Studio. This will also install the necessary Android SDKs (the tools to build an Android app).

3.  **Install Java (JDK):**
    *   Android Studio usually includes the correct Java version. If you run into issues, you may need to install it manually. We recommend OpenJDK version 17.

### Step 3: Build the Android App (.apk file)

Now you will use your computer's terminal (like `Command Prompt` or `PowerShell` on Windows) to run the commands that build the app.

1.  **Open a Terminal in Your Project Folder:**
    *   Navigate to the folder where you unzipped your project code.

2.  **Install Project Dependencies:**
    *   In the terminal, run this command. This will download all the necessary libraries for your project. It may take a few minutes.
        ```bash
        npm install
        ```

3.  **Build the Web Part of Your App:**
    *   This command prepares your Next.js code for the mobile app.
        ```bash
        npm run build:mobile
        ```
    *   *(Note: This is a custom command that runs `next build` and `npx cap sync` together).*

4.  **Open the Project in Android Studio:**
    *   This command will automatically open Android Studio with your project's Android folder.
        ```bash
        npx cap open android
        ```

5.  **Build the APK in Android Studio:**
    *   Once Android Studio opens and finishes loading (it may take some time), find the menu at the top.
    *   Click on **`Build`** -> **`Build Bundle(s) / APK(s)`** -> **`Build APK(s)`**.
    *   Android Studio will start building the app. When it's finished, a small notification will appear at the bottom-right corner with a link to **`locate`** the file.
    *   Click **`locate`**. This will open the folder containing your `.apk` file (usually at `android/app/build/outputs/apk/debug/app-debug.apk`).

6.  **Transfer and Install:**
    *   You can now transfer this `app-debug.apk` file to your phone (via USB cable, email, etc.) and install it.

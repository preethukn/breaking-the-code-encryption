# Breaking the Code - Local Setup Guide

If you are running this application in VS Code and seeing a blank page, please follow these steps:

## 1. Install Dependencies
Open your terminal in VS Code and run:
```bash
npm install
```

## 2. Create your `.env` file
1. In the VS Code Explorer (left sidebar), right-click on the folder named **"Breaking the Code"** (or the root folder where `package.json` is).
2. Click **"New File"**.
3. Name the file exactly **`.env`** (make sure it starts with a dot).
4. Open the file and add your Gemini API Key like this:
   ```env
   GEMINI_API_KEY=your_key_here
   ```
   *(You can find your key in the AI Studio settings or from Google AI Studio)*

## 3. Start the Development Server
Run the following command in your terminal:
```bash
npm run dev
```

## 4. Access the Application
The server will likely start on **port 3000**.
Ensure you are visiting:
### [http://localhost:3000](http://localhost:3000)

**Note:** If you tried to access `localhost:300` (short one zero), that is incorrect.

## 5. If the "Access Vector" button doesn't respond:
1. **Check Pop-up Blocker**: Google Login opens a pop-up window. Make sure your browser isn't blocking it (look for an icon at the end of the URL bar).
2. **Open Console**: Press `F12` or `Ctrl+Shift+I` (Cmd+Shift+I on Mac) and click the **Console** tab.
3. If you see "Firebase: Error...", it means your local machine cannot talk to your Firebase project. Ensure your internet is connected.
4. Refresh the page and try again.

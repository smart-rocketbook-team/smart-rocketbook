# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Connect to the backend

The backend address comes from `EXPO_PUBLIC_API_URL`, so it can change without editing code.

1. Copy `.env.example` to `.env` in this folder. Git ignores `.env`.
2. Set the address for your device:

   | Device | `EXPO_PUBLIC_API_URL` | Start the backend with |
   | :-- | :-- | :-- |
   | Android emulator | `http://10.0.2.2:8000` | `python -m uvicorn app.main:app --reload` |
   | Physical phone | `http://YOUR_COMPUTER_IP:8000` | `python -m uvicorn app.main:app --reload --host 0.0.0.0` |

3. Restart Expo after changing `.env`.

For a physical phone, connect the phone and computer to the same Wi-Fi. Run `ipconfig` on the computer and use the IPv4 address of the Wi-Fi adapter. If the phone cannot connect, open `http://YOUR_COMPUTER_IP:8000/health` in its browser. If that fails too, allow Python through Windows Firewall on private networks. University Wi-Fi often blocks device-to-device traffic, so a phone hotspot may be needed.

Use `http://` only in development. Production must use an `https://` address.

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

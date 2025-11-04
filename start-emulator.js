// const { exec } = require("child_process");

// const avdName = "Pixel_7"; // 👈 Specific emulator name

// console.log(`🚀 Starting emulator: ${avdName}...`);

// exec(`emulator -avd ${avdName} -no-snapshot -gpu auto`, (error, stdout, stderr) => {
//   if (error) {
//     console.error(`❌ Emulator failed: ${error.message}`);
//     return;
//   }
//   if (stderr) console.error(`⚠️ ${stderr}`);
//   console.log(stdout);
// });


// const { exec } = require("child_process");

// const avdName = "Pixel_7";

// console.log(`🚀 Starting emulator: ${avdName}...`);

// const emulatorProcess = exec(`emulator -avd ${avdName} -no-snapshot -gpu auto`, (error, stdout, stderr) => {
//   if (error) {
//     console.error(`❌ Emulator failed: ${error.message}`);
//     return;
//   }
//   if (stderr) console.error(`⚠️ ${stderr}`);
//   console.log(stdout);
// });

// // Wait until device is ready
// const waitForDevice = () => {
//   console.log("⏳ Waiting for emulator to be ready...");
//   const checkDevice = exec("adb wait-for-device", (error) => {
//     if (error) {
//       console.error("❌ ADB not responding. Make sure it's in PATH.");
//       return;
//     }
//     console.log("✅ Emulator is ready! Running React Native app...");
//     exec("npx react-native run-android", (err, stdout, stderr) => {
//       if (err) {
//         console.error(`❌ Failed to run app: ${err.message}`);
//         return;
//       }
//       console.log(stdout);
//     });
//   });
// };

// setTimeout(waitForDevice, 20000); // wait 20 seconds before checking device





const { exec } = require("child_process");

const avdName = "Pixel_7";
const waitTime = 210000; // 3.5 minutes in milliseconds

console.log(`🚀 Starting emulator: ${avdName}...`);

const emulatorProcess = exec(`emulator -avd ${avdName} -no-snapshot -gpu auto`, (error, stdout, stderr) => {
  if (error) {
    console.error(`❌ Emulator failed to start: ${error.message}`);
    return;
  }
  if (stderr) console.error(`⚠️ ${stderr}`);
  console.log(stdout);
});

// Wait for emulator to boot completely
console.log(`🕒 Waiting ${waitTime / 1000 / 60} minutes for emulator to boot...`);

setTimeout(() => {
  console.log("🔍 Checking if emulator is ready...");

  exec("adb wait-for-device", (adbError) => {
    if (adbError) {
      console.error("❌ ADB not responding. Make sure Android SDK is set in PATH.");
      return;
    }

    // Optional: unlock screen (sometimes emulator boots but stays locked)
    exec("adb shell input keyevent 82", () => {
      console.log("📱 Emulator is unlocked and ready.");
    });

    console.log("✅ Emulator is ready! Now running your React Native app...");

    // Run your React Native app
    const rnProcess = exec("npx react-native run-android", (err, stdout, stderr) => {
      if (err) {
        console.error(`❌ Failed to run app: ${err.message}`);
        return;
      }
      if (stderr) console.error(`⚠️ ${stderr}`);
      console.log(stdout);
    });

    rnProcess.stdout.on("data", (data) => console.log(data.toString()));
    rnProcess.stderr.on("data", (data) => console.error(data.toString()));
  });
}, waitTime);

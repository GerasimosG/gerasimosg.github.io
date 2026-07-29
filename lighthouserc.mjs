export default {
  ci: {
    collect: {
      chromePath: process.env.CHROME_PATH,
      numberOfRuns: 3,
      staticDistDir: "./dist",
      url: ["http://localhost/"],
      settings: {
        formFactor: "mobile",
        screenEmulation: {
          deviceScaleFactor: 1.75,
          disabled: false,
          height: 823,
          mobile: true,
          width: 412,
        },
        throttling: {
          cpuSlowdownMultiplier: 2,
          downloadThroughputKbps: 1474.56,
          requestLatencyMs: 562.5,
          rttMs: 150,
          throughputKbps: 1638.4,
          uploadThroughputKbps: 675,
        },
        throttlingMethod: "simulate",
      },
    },
    upload: {
      target: "filesystem",
    },
  },
};

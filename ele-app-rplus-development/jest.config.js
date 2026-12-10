module.exports = {
    verbose: true,
    testMatch: [
        "<rootDir>/__test__/client/**/**/*.test.js",
        "<rootDir>/__test__/server/**/*.test.js"
    ],
    testURL: "http://localhost/",
    collectCoverageFrom: [
        "src/**/*.{js,jsx}"
    ],
    coverageReporters: [
        "text",
        "html"
    ],
    transform: {
        "^.+\\.(js|jsx)$": "babel-jest"
    },
    setupFiles: [
        "<rootDir>/setUpTests.js"
    ],
    modulePaths: [
        "__mocks__"
    ],
    moduleNameMapper: {
        "\\.(css|sass|scss)$": "styleMock.js",
        "\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$": "fileMock.js",
        "^react$": "<rootDir>/node_modules/react",
        "react-redux": "<rootDir>/node_modules/react-redux",
        "enzyme-adapter-react-16": "<rootDir>/node_modules/enzyme-adapter-react-16",
        "redux-form": "<rootDir>/node_modules/redux-form",
        "react-intl-redux": "<rootDir>/node_modules/react-intl-redux"
    },
    testPathIgnorePatterns: [
        "/node_modules/",
        "/build/",
        "<rootDir>/(?:.+?)/__snapshots__/"
    ],
    setupFilesAfterEnv: ["<rootDir>/jest.startup.js"]
}
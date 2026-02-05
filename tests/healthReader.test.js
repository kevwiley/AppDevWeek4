const {metricReader} = require("../healthReader.js")

describe("metricReader Function Tests", () => {

    //tests that json files can be read, if not a defined result isn't returned and test fails.
    test("metricReader can read json files", async () => {
        await expect(metricReader("health-metrics.json")).resolves.toBeDefined();
    });

    //fails if there is no json file found
    test("metricReader errors when no json", async () => {
        await expect(metricReader("nonexistantFile.json")).rejects.toThrow();
    });
    //makes sure that a number is returned by the function
    test("metricReader returns a number", async () => {
        const result = await metricReader("health-metrics.json");
        expect(typeof result).toBe("number");
    });

});
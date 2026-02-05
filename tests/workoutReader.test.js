// Test your workoutReader.js module here

const {workoutReader} = require("../workoutReader.js")

describe("workoutReader Function Tests", () => {

    //checks that results are able to be returned from data in csv file
    test("workoutReader can read cvs files", async () => {
        const result = await workoutReader("workouts.csv");
        expect(result).toBeDefined();
        expect(result).toHaveProperty("totalWorkouts");
        expect(result).toHaveProperty("totalMinutes");
    });

    //fails if there is no csv file found
    test("workoutReader errors when no json", async () => {
        await expect(workoutReader("nonexistantFile.csv")).rejects.toThrow();
    });
    //makes sure that a number is returned for each result
    test("workoutReader returns both results as a number", async () => {
        const result = await workoutReader("workouts.csv");
        expect(typeof result.totalWorkouts).toBe("number");
        expect(typeof result.totalMinutes).toBe("number");
    });

});
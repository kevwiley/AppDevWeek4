require("dotenv").config();
console.log(process.env.USER_NAME); 
console.log(process.env.WEEKLY_GOAL);

const { metricReader } = require("./healthReader");
const { workoutReader } = require("./workoutReader");

async function processFiles() {
    try {

        //gets values from environment variables
        const userName = process.env.USER_NAME;
        const weeklyGoal = Number(process.env.WEEKLY_GOAL);

        console.log(`Processing Data for: ${userName}`);

        console.log("Reading Health Data. . .");
        //uses metricReader from health-metrics to get entries count
        const healthEntriesCount = await metricReader("health-metrics.json");

        console.log("Reading Workout Data. . .");
        //use workoutreader from workouts.csv to get counts
        const workoutinfo = await workoutReader("workouts.csv");
        const totalWorkoutsCount = workoutinfo.totalWorkouts;
        const totalMinutesCount = workoutinfo.totalMinutes;

        console.log("\n=== SUMMARY ===");        
        console.log("Health Entries Found:", healthEntriesCount);
        console.log("Workouts Found:", totalWorkoutsCount);
        console.log("Total Workout Time:", totalMinutesCount, "minutes");
        console.log("Weekly Goal:", weeklyGoal, "minutes");
        //checks if user reached their daily goal by comparing minutes in workout.csv to minutes in .env
        if (totalMinutesCount >= weeklyGoal) {
            console.log(`Congratulations ${userName}! You have reached your weekly goal!`)
        } else {
            console.log(`You must work ${weeklyGoal - totalMinutesCount} or more minutes to reach your weekly goal!`);
        }

    } catch (error){ //catches any errors that occur when going through each function and file
        console.error(`Error Occured When Reading Files: ${error.message}`)
    }
}

processFiles();
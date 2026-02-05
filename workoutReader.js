const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

async function workoutReader(file) {
    return new Promise((resolve, reject) =>{
        try {

            const filepath = path.join(__dirname, "data", file);

            let totalWorkouts = 0;
            let totalMinutes = 0;

            fs.createReadStream(filepath).on("error",(error) => {
                //handles errors with reading the csv file
                reject(new Error(`Error Reading CSV file: ${error.message}`));
            })
            //connects file stream to csv parser.
            .pipe(csv())
            .on("data", (row) => {
                totalWorkouts++; //increases workoutcount each line

                //converts the workout duration to a number that can be added
                const workoutDuration = Number(row.duration);
                if (!isNaN(workoutDuration)) {
                    totalMinutes += workoutDuration;
                }
            })
            .on("end", () => {

                //displays results
                console.log("Total Workouts:", totalWorkouts);
                console.log("Total Minutes:", totalMinutes);

                resolve({ //returns results
                    totalWorkouts: totalWorkouts,
                    totalMinutes: totalMinutes
                });
            });

        } catch (error) {
            reject(new Error(`Error When Getting Workout Information: ${error.message}`));
        }
    });
}

module.exports = {workoutReader}

//Tests
workoutReader("workouts.csv");
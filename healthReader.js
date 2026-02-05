const fs = require("fs").promises;
const path = require("path");

async function metricReader(file) {
    try {

        const filepath = path.join(__dirname, "data", file);
        //gets data from health-metrics and stores as text
        const fileData = await fs.readFile(filepath, "utf8");
        //converts filedata json intoo object
        const data = JSON.parse(fileData);

        //checks for more errors, makes sure metrics is valid, and that metirx is an array
        if (!data.metrics || !Array.isArray(data.metrics)) {
            throw new Error("Metrics Format is invalid");
        }

        const metricCount = data.metrics.length;
        //displays the total amount of health entries
        console.log("Health Entries Count:", metricCount)
        //returns count
        return metricCount;

    } catch (error) { //handles any error that occur when reading from json file
        throw new Error(`Error Occured When Reading Data: ${error.message}`);
    }
}

module.exports = {metricReader};

//Tests
//metricReader("health-metrics.json")

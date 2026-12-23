export interface TestCase{
    id: number;
    title: string;
    status: "Pass" | "Fail" | "Skip";
    durationMs: number;
}

export interface TestRunRespose{
    status: number;
    suite: string;
    data: TestCase[];
    pagination:{
    page: number;
    totalPages: number;
    };

}

function fetchTestRunReport(): TestRunRespose{
    return{
        status:200,
        suite: "Regression",
        data:[
        {
            id: 101,
            title: "Valid user should be able to login",
            status: "Pass",
            durationMs: 820,
        },
        {
         id: 102,
            title: "Incorrect password shows an error message",
            status: "Fail",
            durationMs: 820,
        }
    ],
       pagination: {page: 1, totalPages: 5},

    }
}

const report = fetchTestRunReport();
console.table(report.data);
// report.data.forEach((testCase) => {
//        console.log(`ID: ${testCase.id}`);
//        console.log(`Title: ${testCase.title}`);
//        console.log(`Status: ${testCase.status}`);
//        console.log(`Duration: ${testCase.durationMs}`);
// });

//Filter

const failedTests = report.data.filter(
       (testCase) => testCase.status === "Fail" 
);

console.table(failedTests);

//Find

const findTests = report.data.find(
       (testCase) => testCase.id === 101
);

console.log(findTests);

const allPass = report.data.every(
    (testCase) => testCase.status === "Pass"
);

console.log("All test passed?:", allPass);

const hasFailures = report.data.some(
    (testCase) => testCase.status === "Fail"
);

console.log("Has failures:", hasFailures);

const totalDuration = report.data.reduce(
    (total, testCase) => total + testCase.durationMs,0
);

const averageDuration = totalDuration / report.data.length;

console.log("Total:", totalDuration);
console.log("Average:", averageDuration );
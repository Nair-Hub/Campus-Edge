const jsExecutable = `function twoSum(nums, target) {\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        let diff = target - nums[i];\n        if (map.has(diff)) return [map.get(diff), i];\n        map.set(nums[i], i);\n    }\n    return [];\n};\nreturn typeof twoSum !== "undefined" ? twoSum : null;`;
try {
    const userFn = new Function(jsExecutable)();
    console.log("Function generated:", typeof userFn);
    if (userFn) {
        const r1 = userFn([2, 7, 11, 15], 9);
        console.log("Result 1:", r1);
    }
} catch (e) {
    console.error("Error:", e.message);
}

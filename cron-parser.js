/**
 * Cron Parser - Node.js
 * Parses a standard cron expression (5 fields + command)
 * and expands each field into its concrete values.
 */

const FIELD_RANGES = {
    minute: [0, 59],
    hour: [0, 23],
    "day of month": [1, 31],
    month: [1, 12],
    "day of week": [0, 6]
};

function parseField(field, min, max) {
    if (field === "*") {
        return [...Array(max - min + 1).keys()].map(v => v + min);
    }

    let values = new Set();

    const parts = field.split(",");
    for (let part of parts) {
        if (part.includes("/")) {
            const [rangePart, stepPart] = part.split("/");
            const step = parseInt(stepPart, 10);

            let rangeStart = min;
            let rangeEnd = max;

            if (rangePart.includes("-")) {
                const [a, b] = rangePart.split("-").map(Number);
                rangeStart = a;
                rangeEnd = b;
            }

            for (let i = rangeStart; i <= rangeEnd; i += step) {
                values.add(i);
            }
            continue;
        }
        if (part.includes("-")) {
            const [start, end] = part.split("-").map(Number);
            for (let i = start; i <= end; i++) values.add(i);
            continue;
        }

        values.add(parseInt(part, 10));
    }

    return Array.from(values).sort((a, b) => a - b);
}

function main() {
    const arg = process.argv.slice(2).join(" ").trim();
    if (!arg) {
        console.error("Usage: cron-parser \"*/15 0 1,15 * 1-5 /usr/bin/find\"");
        process.exit(1);
    }

    const parts = arg.split(/\s+/);
    if (parts.length < 6) {
        console.error("Invalid cron expression. Expected 6 fields.");
        process.exit(1);
    }

    const [minF, hourF, domF, monthF, dowF, ...cmdParts] = parts;
    const command = cmdParts.join(" ");

    const parsed = {
        minute: parseField(minF, ...FIELD_RANGES.minute),
        hour: parseField(hourF, ...FIELD_RANGES.hour),
        "day of month": parseField(domF, ...FIELD_RANGES["day of month"]),
        month: parseField(monthF, ...FIELD_RANGES.month),
        "day of week": parseField(dowF, ...FIELD_RANGES["day of week"]),
        command
    };

    for (let key of Object.keys(parsed)) {
        const paddedKey = key.padEnd(14, " ");
        const value = Array.isArray(parsed[key])
            ? parsed[key].join(" ")
            : parsed[key];
        console.log(`${paddedKey}${value}`);
    }
}

main();

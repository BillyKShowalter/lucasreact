import { describe, it, expect, vi, beforeEach } from "vitest";
import fs from "fs";
import { getServiceFrontmatter, getAllServiceFrontmatter } from "./contentServices";

// Mock the entire "fs" module so we don't read from the real filesystem
vi.mock("fs");

describe("Content Services", () => {
    beforeEach(() => {
        // Clear out any mock return values between tests
        vi.resetAllMocks();
    });

    describe("getServiceFrontmatter", () => {
        it("should return null if the markdown file does not exist", () => {
            vi.mocked(fs.existsSync).mockReturnValue(false);

            const result = getServiceFrontmatter("missing-service");

            expect(result).toBeNull();
        });

        it("should return parsed frontmatter if the markdown file exists", () => {
            vi.mocked(fs.existsSync).mockReturnValue(true);

            const mockMarkdown = `---
title: Test Service
description: A mock service for testing
---
# Content goes here`;

            vi.mocked(fs.readFileSync).mockReturnValue(mockMarkdown);

            const result = getServiceFrontmatter("test-service");

            expect(result).toEqual({
                title: "Test Service",
                description: "A mock service for testing",
            });
        });
    });

    describe("getAllServiceFrontmatter", () => {
        it("should return an empty array if the services directory does not exist", () => {
            vi.mocked(fs.existsSync).mockReturnValue(false);

            const result = getAllServiceFrontmatter();

            expect(result).toEqual([]);
        });

        it("should return frontmatter for all .md files, ignoring other file types", () => {
            vi.mocked(fs.existsSync).mockReturnValue(true);
            vi.mocked(fs.readdirSync).mockReturnValue(
                ["roofing.md", "ignore-me.txt"] as unknown as ReturnType<typeof fs.readdirSync>,
            );
            vi.mocked(fs.readFileSync).mockReturnValue("---\ntitle: Roofing\n---");

            const result = getAllServiceFrontmatter();

            expect(result).toHaveLength(1);
            expect(result[0]).toEqual({ title: "Roofing" });
        });
    });
});

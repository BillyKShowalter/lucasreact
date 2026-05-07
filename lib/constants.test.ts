import { describe, it, expect } from "vitest";

import {
    BUSINESS,
    SERVICES,
    PROJECTS,
    TESTIMONIALS,
    CTA_PRIMARY,
} from "./constants";

describe("Constants Copy Audit", () => {
    it("should have a properly populated BUSINESS object", () => {
        expect(BUSINESS.name).toBeTruthy();
        expect(BUSINESS.phone).toBeTruthy();
        expect(BUSINESS.email).toBeTruthy();
        expect(BUSINESS.serviceAreas.length).toBeGreaterThan(0);
    });

    it("should have a properly populated SERVICES array", () => {
        expect(SERVICES.length).toBeGreaterThan(0);
        SERVICES.forEach((service) => {
            expect(service.slug).toBeTruthy();
            expect(service.title).toBeTruthy();
            expect(service.description).toBeTruthy();
            expect(service.image).toBeTruthy();
        });
    });

    it("should have a properly populated PROJECTS array", () => {
        expect(PROJECTS.length).toBeGreaterThan(0);
        PROJECTS.forEach((project) => {
            expect(project.title).toBeTruthy();
            expect(project.location).toBeTruthy();
            expect(project.summary).toBeTruthy();
            expect(project.image).toBeTruthy();
        });
    });

    it("should have a properly populated TESTIMONIALS array", () => {
        expect(TESTIMONIALS.length).toBeGreaterThan(0);
        TESTIMONIALS.forEach((testimonial) => {
            expect(testimonial.name).toBeTruthy();
            expect(testimonial.quote).toBeTruthy();
        });
    });

    it("should have a properly populated CTA_PRIMARY object", () => {
        expect(CTA_PRIMARY.title).toBeTruthy();
        expect(CTA_PRIMARY.description).toBeTruthy();
        expect(CTA_PRIMARY.primary).toBeTruthy();
    });
});
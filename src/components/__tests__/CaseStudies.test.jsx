import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import CaseStudies from "../CaseStudies";

describe("CaseStudies component", () => {
  it("renders the case studies section heading", () => {
    render(<CaseStudies />);

    expect(
      screen.getByRole("heading", {
        name: "Diagnosing and solving real-world problems",
      })
    ).toBeInTheDocument();
  });

  it("renders the NVIDIA case study", () => {
    render(<CaseStudies />);

    expect(
      screen.getByRole("heading", {
        name: "NVIDIA App Optimization Failure",
        level: 3,
      })
    ).toBeInTheDocument();

    expect(screen.getByText("Resolved")).toBeInTheDocument();
  });

  it("displays relevant technical skills", () => {
    render(<CaseStudies />);

    expect(screen.getByText("PowerShell", { exact: true }))
      .toBeInTheDocument();

    expect(screen.getByText("Windows Registry", { exact: true }))
      .toBeInTheDocument();
  });

  it("keeps the full case study collapsed by default", () => {
    render(<CaseStudies />);

    const summary = screen.getByText("Read full case study");
    const details = summary.closest("details");

    expect(details).not.toHaveAttribute("open");
  });

  it("allows the case study to expand and collapse", () => {
    render(<CaseStudies />);

    const summary = screen.getByText("Read full case study");
    const details = summary.closest("details");

    fireEvent.click(summary);
    expect(details).toHaveAttribute("open");

    fireEvent.click(summary);
    expect(details).not.toHaveAttribute("open");
  });
});
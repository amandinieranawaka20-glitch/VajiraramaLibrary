import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import BookDetailsPage from "./BookDetailsPage";
import CataloguePage from "./CataloguePage";

afterEach(cleanup);

function renderCatalogue(initialEntry = "/catalogue") {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/catalogue" element={<CataloguePage />} />
        <Route path="/books/:bookId" element={<BookDetailsPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("library catalogue", () => {
  it("filters titles by the search query", () => {
    renderCatalogue();

    fireEvent.change(screen.getByRole("textbox", { name: "Search the catalogue" }), {
      target: { value: "Pico Iyer" },
    });

    expect(screen.getByRole("heading", { name: "The Art of Stillness" })).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "Island of a Thousand Mirrors" })).toBeNull();
  });

  it("opens a selected book's details from its catalogue card", () => {
    renderCatalogue();

    fireEvent.click(screen.getByRole("link", {
      name: "View Island of a Thousand Mirrors by Nayomi Munaweera",
    }));

    expect(screen.getByRole("heading", {
      level: 1,
      name: "Island of a Thousand Mirrors",
    })).toBeTruthy();
    expect(screen.getByText("978-1-250-02791-4")).toBeTruthy();
  });
});

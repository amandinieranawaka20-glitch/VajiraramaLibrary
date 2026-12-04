import { useState } from "react";
import { Search, Sparkles, X } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import BookCard from "../components/BookCard";
import PageIntro from "../components/PageIntro";
import { books, categories } from "../data/books";

function CataloguePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState("All books");
  const query = searchParams.get("q") ?? "";
  const filteredBooks = books.filter((book) => {
    const matchesCategory = category === "All books" || book.category === category;
    const searchable = `${book.title} ${book.author} ${book.category}`.toLowerCase();
    return matchesCategory && searchable.includes(query.toLowerCase());
  });

  return (
    <>
      <PageIntro
        eyebrow="Find a new favourite"
        title={<>A whole world<br />on <em>these shelves.</em></>}
        lead="Wander through the catalogue and follow whatever catches your eye."
      />
      <section className="catalogue-section page-width">
        <div className="catalogue-tools">
          <label className="catalogue-search">
            <Search size={18} />
            <input
              aria-label="Search the catalogue"
              placeholder="Search title, author, or topic..."
              value={query}
              onChange={(event) => setSearchParams(event.target.value ? { q: event.target.value } : {})}
            />
            {query && <button type="button" className="clear-search" onClick={() => setSearchParams({})} aria-label="Clear search"><X size={16} /></button>}
          </label>
          <div className="catalogue-count"><span>{filteredBooks.length.toString().padStart(2, "0")}</span> books to explore</div>
        </div>
        <div className="category-list" aria-label="Filter by category">
          {categories.map((item) => (
            <button key={item} type="button" className={`category-chip${category === item ? " category-chip-active" : ""}`} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
        {filteredBooks.length ? (
          <div className="book-grid catalogue-grid">
            {filteredBooks.map((book, index) => <BookCard key={book.id} book={book} index={index} />)}
          </div>
        ) : (
          <div className="empty-state"><Search size={24} /><h2>No titles found just yet.</h2><p>Try a different search or browse another category.</p><button className="outline-button" type="button" onClick={() => { setSearchParams({}); setCategory("All books"); }}>Clear filters <X size={15} /></button></div>
        )}
        <div className="catalogue-note"><Sparkles size={15} /><span>This is a sample catalogue preview. Live book records and availability will come from Koha through the library API.</span></div>
      </section>
    </>
  );
}

export default CataloguePage;

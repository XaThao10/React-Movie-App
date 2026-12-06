import { useRef } from 'react';
import { CATEGORIES } from '../../lib/categories';

const inputClass =
  'w-full rounded-xl border border-white/10 bg-neutral-950/60 px-4 py-3 text-neutral-100 placeholder:text-neutral-600 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/20';

function Field({ label, htmlFor, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm font-medium text-neutral-300">
        {label}
      </label>
      {children}
    </div>
  );
}

function NewMovieForm({ onAddMovies, submitting }) {
  // useRef reads the input values on submit
  const titleInputRef = useRef();
  const categoryInputRef = useRef();
  const imageInputRef = useRef();
  const coverImageInputRef = useRef();
  const ratingInputRef = useRef();
  const descriptionInputRef = useRef();

  function submitHandler(event) {
    event.preventDefault();

    onAddMovies({
      title: titleInputRef.current.value,
      category: categoryInputRef.current.value,
      image: imageInputRef.current.value,
      coverImage: coverImageInputRef.current.value,
      rating: ratingInputRef.current.value,
      description: descriptionInputRef.current.value,
    });
  }

  return (
    <form
      onSubmit={submitHandler}
      className="grid gap-5 rounded-3xl border border-white/5 bg-neutral-900/60 p-6 shadow-2xl sm:grid-cols-2 sm:p-8"
    >
      <Field label="Movie Title" htmlFor="title">
        <input type="text" required id="title" ref={titleInputRef} placeholder="e.g. Dune: Part Two" className={inputClass} />
      </Field>
      <Field label="Movie Category" htmlFor="category">
        <select id="category" ref={categoryInputRef} className={inputClass}>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Movie Image (poster URL)" htmlFor="image">
        <input type="url" required id="image" ref={imageInputRef} placeholder="https://..." className={inputClass} />
      </Field>
      <Field label="Cover Movie Image (wide URL)" htmlFor="cover">
        <input type="url" required id="cover" ref={coverImageInputRef} placeholder="https://..." className={inputClass} />
      </Field>
      <Field label="Rating" htmlFor="rating">
        <input type="text" required id="rating" ref={ratingInputRef} placeholder="e.g. 8.5" className={inputClass} />
      </Field>
      <div className="sm:col-span-2">
        <Field label="Description" htmlFor="description">
          <textarea required rows="5" id="description" ref={descriptionInputRef} placeholder="What's it about?" className={`${inputClass} resize-y`} />
        </Field>
      </div>
      <div className="flex justify-end sm:col-span-2">
        <button
          disabled={submitting}
          className="cursor-pointer rounded-full bg-accent px-8 py-3 font-semibold text-white shadow-lg shadow-accent/25 transition hover:bg-accent-soft active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Adding…' : 'Add Movie'}
        </button>
      </div>
    </form>
  );
}

export default NewMovieForm;

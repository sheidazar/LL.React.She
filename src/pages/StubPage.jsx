export default function StubPage({ title }) {
  return (
    <div className="container" style={{ paddingTop: 64, paddingBottom: 64 }}>
      <h1 className="ll-type-generic">{title}</h1>
      <p className="ll-type-paragraph" style={{ marginTop: 12 }}>
        This page is out of scope for Module 1 of the capstone and will be
        built out in a later module.
      </p>
    </div>
  );
}

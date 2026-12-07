export default function Home() {
  return (
    <main className="shell">
      <header className="topbar"><span className="logo">VEX<span>.</span></span><span className="tag">DIGITAL STORE</span></header>
      <section className="hero">
        <p className="eyebrow">YOUR DIGITAL MARKETPLACE</p>
        <h1>Everything digital.<br/><span>One place.</span></h1>
        <p className="intro">Gift cards, gaming subscriptions, premium services and more.</p>
        <div className="status"><i /> Store foundation is online</div>
      </section>
      <section className="grid">
        {["Gift Cards", "PlayStation Plus", "Xbox Game Pass", "Games", "Premium & Currencies", "NFT Hunter"].map((name, i) => (
          <article className="tile" key={name}><span className="number">0{i + 1}</span><h2>{name}</h2><p>{i === 5 ? "Compare supported NFT marketplace listings." : "Product category — catalog coming next."}</p></article>
        ))}
      </section>
      <footer>VEX DIGITAL STORE · FOUNDATION BUILD</footer>
    </main>
  );
}

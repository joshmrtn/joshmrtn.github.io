export default function Home() {
  return (
    <main
      className="surface m-2 mx-auto flex max-w-6xl grow flex-col bg-background
        text-foreground"
    >
      <h1 className="mb-4 text-xl">Josh Martin</h1>
      <div className="mx-auto flex max-w-prose flex-col gap-1">
        <p>Josh Martin • Personal Website</p>
        <p>Under construction 🚧</p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur
          rem, quisquam illo obcaecati ex non fugiat est ratione asperiores, ut
          expedita commodi recusandae quasi labore, repellendus eius numquam
          enim nobis.
        </p>
      </div>

      <div className="mx-auto max-w-2xl border-t border-border text-balance">
        <h1 className="p-3">Surfaces:</h1>
        <div
          className="surface rounded bg-background p-3 text-foreground shadow-md
            inset-shadow-sm shadow-shadow inset-shadow-highlight"
        >
          <p>This is a standard surface (.surface)</p>
          <p className="border-t border-border-muted">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cupiditate
            consequatur veniam fuga asperiores corporis accusantium aliquam
            neque quia eius perferendis, culpa officia alias similique dolorum
            vero rem inventore nisi molestiae?
          </p>
          <div
            className="surface-raised rounded bg-background p-2 text-foreground
              shadow-sm inset-shadow-sm shadow-shadow inset-shadow-highlight"
          >
            <p>This is a raised surface (.surface-raised)</p>
            <p className="border-t border-border-muted">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Numquam
              sequi doloremque at! Exercitationem modi aspernatur laudantium quo
              vitae tenetur adipisci, harum dolores perferendis? Provident harum
              qui repellendus eaque, aliquid beatae.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export function PageTitle({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <>
      <h1 className="title">{title}</h1>
      {description ? <p className="subtitle">{description}</p> : null}
    </>
  );
}

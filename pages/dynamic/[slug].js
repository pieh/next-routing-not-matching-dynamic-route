export default function DynamicPage({ slug }) {
  return <div>Dynamic Page {slug}</div>;
}

export function getServerSideProps(context) {
  const { slug } = context.params;

  return {
    props: {
      slug,
    },
  };
}

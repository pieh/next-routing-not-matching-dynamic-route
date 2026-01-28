export default function ControlPage() {
  return <div>Control page</div>;
}
// just to mark this as pages output and not static
export function getServerSideProps() {
  return {
    props: {
      foo: "bar",
    },
  };
}

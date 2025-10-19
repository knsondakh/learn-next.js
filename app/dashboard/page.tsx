import CardList from "../components/dashboard/CardList";
import ViewUserButton from "../components/dashboard/ViewUserButton";

//endpoint api
const base_url = "https://jsonplaceholder.typicode.com/posts/";

interface Iposts {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const Dashboard = async () => {
  // fetch data dari jsonplaceholder
  const response = await fetch(base_url, {
    cache: "no-store" 
  });
  // pastikan didalam post hanya memasukan IPost
  const posts: Iposts[] = await response.json();
  return (
    <div>
      <h1 className="text-fuchsia-400 text-center text-3xl my-10">dashboard page</h1>
      {/* mapping */}
      {/* jadi memasukan post di 'post dialam 'posts'*/}
      {posts.map((post) => {
        return (
          <CardList key={post.id}>
            <p>{post.id}</p>
            <p>{post.title}</p>
            <p>{post.body}</p>
            <ViewUserButton userId={post.userId} />
          </CardList>
        );
      })}
    </div>
  );
};

export default Dashboard;

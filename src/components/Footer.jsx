export default function Footer() {
  const currYear = new Date().getFullYear();
  const author = "Mohamed Mostafa";
  const email = "mohmost25@gmail.com";
  return (
    <footer className="footer">
      <p>© {currYear} movieDux. All rights reserved.</p>
      <p>Created by {author}</p>
      <p>Contact: {email}</p>
    </footer>
  );
}

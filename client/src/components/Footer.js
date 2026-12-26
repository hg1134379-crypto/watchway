export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <h3>WatchWay</h3>
          <p>Watches worth wearing every day.</p>
        </div>
        <div>
          <h3>Collections</h3>
          <p>Automatic</p>
          <p>Chronograph</p>
          <p>Everyday classics</p>
        </div>
        <div>
          <h3>Shipping</h3>
          <p>Free shipping above ₹5,000</p>
        </div>
      </div>
      <p className="copy">
        © {new Date().getFullYear()} WatchWay. Built with React, Node.js and MySQL.
      </p>
    </footer>
  );
}
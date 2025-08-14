import logo from "./logo.svg";
import "./App.css";
import Home from "./components/Home";
import Header from "./components/Header";
import ListPage from "./components/ListPage";
import DetailPage from "./components/DetailPage";
import NotFound from "./components/NotFound";
import BookingFlow from "./components/BookingFlow";
import ContactPage from "./components/ContactPage";
import DataService from "./services/DataServices";
import { useHashRoute } from "./services/RouterServices";

/* APP */
function App() {
  const [route, navigate] = useHashRoute();
  return (
    <div>
      <Header />
      {route.name === "home" && <Home />}
      {route.name === "destList" && <ListPage type="dest" />}
      {route.name === "tourList" && <ListPage type="ture" />}
      {route.name === "destDetail" &&
        (function () {
          const item = DataService.DESTINACIJE.find(function (d) {
            return d.slug === route.slug;
          });
          return item ? (
            <DetailPage item={item} backTo="#/destinacije" tip="dest" />
          ) : (
            <NotFound />
          );
        })()}
      {route.name === "tourDetail" &&
        (function () {
          const item = DataService.TURE.find(function (t) {
            return t.slug === route.slug;
          });
          return item ? (
            <DetailPage item={item} backTo="#/ture" tip="ture" />
          ) : (
            <NotFound />
          );
        })()}
      {route.name === "booking" && (
        <BookingFlow tip={route.tip} slug={route.slug} />
      )}
      {route.name === "contact" && <ContactPage />}
      {route.name === "notfound" && <NotFound />}

      <footer>
        <div className="container">
          <div>© {new Date().getFullYear()} Tripify</div>
          <div>
            <a href="#/kontakt">Kontakt</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

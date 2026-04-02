import OrderedMap "mo:base/OrderedMap";
import Array "mo:base/Array";
import Text "mo:base/Text";
import Time "mo:base/Time";
import Iter "mo:base/Iter";
import Nat "mo:base/Nat";
import Migration "migration";

(with migration = Migration.run)
actor TrangWebPhim {
  transient let textMap = OrderedMap.Make<Text>(Text.compare);

  var reviews : OrderedMap.Map<Text, [Review]> = textMap.empty();
  var streamingSites : OrderedMap.Map<Text, StreamingSite> = textMap.empty();
  var movies : OrderedMap.Map<Text, Movie> = textMap.empty();

  type Review = {
    rating : Nat;
    text : Text;
    timestamp : Int;
  };

  type StreamingSite = {
    name : Text;
    logoUrl : Text;
    baseUrl : Text;
    quality : Text;
  };

  type Movie = {
    title : Text;
    year : Nat;
    synopsis : Text;
    cast : Text;
    posterUrl : Text;
    trailerUrl : Text;
    quality : Text;
    streamingLinks : [StreamingLink];
    source : Text;
  };

  type StreamingLink = {
    siteName : Text;
    url : Text;
    quality : Text;
  };

  public func themDanhGia(maPhim : Text, danhGia : Nat, noiDung : Text) : async () {
    let review : Review = {
      rating = danhGia;
      text = noiDung;
      timestamp = Time.now();
    };

    let existingReviews = switch (textMap.get(reviews, maPhim)) {
      case null { [] };
      case (?r) { r };
    };

    reviews := textMap.put(reviews, maPhim, Array.append(existingReviews, [review]));
  };

  public query func layDanhGia(maPhim : Text) : async [Review] {
    switch (textMap.get(reviews, maPhim)) {
      case null { [] };
      case (?r) { r };
    };
  };

  public query func layTatCaDanhGia() : async [(Text, [Review])] {
    Iter.toArray(textMap.entries(reviews));
  };

  public func themTrangPhim(ten : Text, logoUrl : Text, baseUrl : Text, chatLuong : Text) : async () {
    let site : StreamingSite = {
      name = ten;
      logoUrl;
      baseUrl;
      quality = chatLuong;
    };
    streamingSites := textMap.put(streamingSites, ten, site);
  };

  public query func layTrangPhim() : async [StreamingSite] {
    let allSites = Iter.toArray(textMap.vals(streamingSites));
    Array.filter(
      allSites,
      func(site : StreamingSite) : Bool {
        site.quality == "720p" or site.quality == "1080p" or site.quality == "4K";
      },
    );
  };

  public query func layTrangPhimTheoTen(ten : Text) : async ?StreamingSite {
    switch (textMap.get(streamingSites, ten)) {
      case null { null };
      case (?site) {
        if (site.quality == "720p" or site.quality == "1080p" or site.quality == "4K") {
          ?site;
        } else {
          null;
        };
      };
    };
  };

  public func themPhim(
    tenPhim : Text,
    namPhatHanh : Nat,
    moTa : Text,
    dienVien : Text,
    posterUrl : Text,
    trailerUrl : Text,
    chatLuong : Text,
    streamingLinks : [StreamingLink],
    nguon : Text,
  ) : async () {
    let movie : Movie = {
      title = tenPhim;
      year = namPhatHanh;
      synopsis = moTa;
      cast = dienVien;
      posterUrl;
      trailerUrl;
      quality = chatLuong;
      streamingLinks;
      source = nguon;
    };
    movies := textMap.put(movies, tenPhim, movie);
  };

  public query func layPhimTheoTen(tenPhim : Text) : async ?Movie {
    switch (textMap.get(movies, tenPhim)) {
      case null { null };
      case (?movie) {
        if (movie.quality == "720p" or movie.quality == "1080p" or movie.quality == "4K") {
          ?movie;
        } else {
          null;
        };
      };
    };
  };

  public query func layTatCaPhim() : async [Movie] {
    let allMovies = Iter.toArray(textMap.vals(movies));
    Array.filter(
      allMovies,
      func(movie : Movie) : Bool {
        movie.quality == "720p" or movie.quality == "1080p" or movie.quality == "4K";
      },
    );
  };

  public func nhapDuLieuHangLoat(phim : [Movie]) : async () {
    for (movie in phim.vals()) {
      if (movie.quality == "720p" or movie.quality == "1080p" or movie.quality == "4K") {
        movies := textMap.put(movies, movie.title, movie);
      };
    };
  };
};

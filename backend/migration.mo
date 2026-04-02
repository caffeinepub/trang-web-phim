import OrderedMap "mo:base/OrderedMap";
import Text "mo:base/Text";
import Nat "mo:base/Nat";

module {
  type OldReview = {
    rating : Nat;
    text : Text;
    timestamp : Int;
  };

  type OldStreamingSite = {
    name : Text;
    logoUrl : Text;
    baseUrl : Text;
    quality : Text;
  };

  type OldActor = {
    reviews : OrderedMap.Map<Text, [OldReview]>;
    streamingSites : OrderedMap.Map<Text, OldStreamingSite>;
  };

  type StreamingLink = {
    siteName : Text;
    url : Text;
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

  type NewActor = {
    reviews : OrderedMap.Map<Text, [OldReview]>;
    streamingSites : OrderedMap.Map<Text, OldStreamingSite>;
    movies : OrderedMap.Map<Text, Movie>;
  };

  public func run(old : OldActor) : NewActor {
    let textMap = OrderedMap.Make<Text>(Text.compare);
    let movies = textMap.empty<Movie>();
    {
      reviews = old.reviews;
      streamingSites = old.streamingSites;
      movies;
    };
  };
};

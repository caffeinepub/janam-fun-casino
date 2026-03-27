import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Storage "blob-storage/Storage";
import Stripe "stripe/stripe";

module {
  type OldActor = {
    userProfiles : Map.Map<Principal, { name : Text }>;
    products : Map.Map<Text, {
      id : Text;
      name : Text;
      price : Nat;
      description : Text;
      image : Storage.ExternalBlob;
      paymentMethod : { #cashOnDelivery };
    }>;
    catalogEntries : Map.Map<Text, {
      id : Text;
      name : Text;
      description : Text;
      products : [{ id : Text; name : Text; price : Nat; description : Text; image : Storage.ExternalBlob; paymentMethod : { #cashOnDelivery } }];
    }>;
    stripeConfiguration : ?Stripe.StripeConfiguration;
    stripeSessions : Map.Map<Text, Principal>;
    isAccessControlInitialized : Bool;
  };

  public func run(old : OldActor) : OldActor {
    old;
  };
};

import AccessControl "authorization/access-control";
import Storage "blob-storage/Storage";
import Stripe "stripe/stripe";
import OutCall "http-outcalls/outcall";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();

  // Track if access control has been initialized
  var isAccessControlInitialized = false;

  // User Profile Management
  public type UserProfile = {
    name : Text;
  };

  // Product Types
  public type Product = {
    id : Text;
    name : Text;
    price : Nat;
    description : Text;
    image : Storage.ExternalBlob;
    paymentMethod : {
      #cashOnDelivery;
    };
  };

  // Catalog Entry Type
  public type CatalogEntry = {
    id : Text;
    name : Text;
    description : Text;
    products : [Product];
  };

  // State
  let userProfiles = Map.empty<Principal, UserProfile>();
  let products = Map.empty<Text, Product>();
  let catalogEntries = Map.empty<Text, CatalogEntry>();

  // Stripe Integration State
  var stripeConfiguration : ?Stripe.StripeConfiguration = null;
  let stripeSessions = Map.empty<Text, Principal>(); // Track session ownership

  // Initializes the access control system and sets up the first admin
  public shared ({ caller }) func initializeAccessControl() : async () {
    if (isAccessControlInitialized) {
      Runtime.trap("Access control already initialized");
    };

    if (userProfiles.isEmpty()) {
      let initialProfile : UserProfile = { name = "Admin" };
      userProfiles.add(caller, initialProfile);
    };
    AccessControl.initialize(accessControlState, caller);
    isAccessControlInitialized := true;
  };

  // Configuration for Stripe Payment Integration - Admin Only
  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    stripeConfiguration := ?config;
  };

  public query func isStripeConfigured() : async Bool {
    stripeConfiguration != null;
  };

  func getStripeConfiguration() : Stripe.StripeConfiguration {
    switch (stripeConfiguration) {
      case (null) { Runtime.trap("Stripe needs to be first configured") };
      case (?value) { value };
    };
  };

  public shared ({ caller }) func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    // Check if caller is the session owner or an admin
    switch (stripeSessions.get(sessionId)) {
      case (null) {
        Runtime.trap("Session not found");
      };
      case (?owner) {
        if (caller != owner and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own session status");
        };
      };
    };
    await Stripe.getSessionStatus(getStripeConfiguration(), sessionId, transform);
  };

  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create checkout sessions");
    };
    let sessionId = await Stripe.createCheckoutSession(getStripeConfiguration(), caller, items, successUrl, cancelUrl, transform);
    stripeSessions.add(sessionId, caller);
    sessionId;
  };

  // Transform callback for HTTP Outcalls in Stripe Integration
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // Role Management Functions - Admin Only
  public shared ({ caller }) func assignCallerUserRole(user : Principal, role : AccessControl.UserRole) : async () {
    // Admin-only check happens inside
    AccessControl.assignRole(accessControlState, caller, user, role);
  };

  // User Role Queries
  public query ({ caller }) func getCallerUserRole() : async AccessControl.UserRole {
    AccessControl.getUserRole(accessControlState, caller);
  };

  public query ({ caller }) func isCallerAdmin() : async Bool {
    AccessControl.isAdmin(accessControlState, caller);
  };

  // User Profile Queries
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Product Management Functions - Admin Only
  public shared ({ caller }) func addInitialProduct(image : Storage.ExternalBlob) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };

    if (products.containsKey("premium_rudraksha_bracelet")) {
      Runtime.trap("Initial product already added");
    };

    let product = {
      id = "premium_rudraksha_bracelet";
      name = "Premium Rudraksha Bracelet";
      price = 399;
      description = "Designed with authentic rudraksha beads and a golden framework symbolizing positive energy and spiritual balance";
      image;
      paymentMethod = #cashOnDelivery;
    };

    products.add(product.id, product);
  };

  // Catalog / Category Management
  public shared ({ caller }) func addCatalogEntry(entry : CatalogEntry) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add catalog entries");
    };
    catalogEntries.add(entry.id, entry);
  };

  public shared ({ caller }) func updateCatalogEntry(entry : CatalogEntry) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update catalog entries");
    };
    catalogEntries.add(entry.id, entry);
  };

  // Product and Catalog Queries - Public Access (including guests)
  public query func getProduct(productId : Text) : async ?Product {
    products.get(productId);
  };

  public query func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public query func getAllCatalogEntries() : async [CatalogEntry] {
    catalogEntries.values().toArray();
  };

  // Category Query - Public Access (including guests)
  public query func getProductsByCategory(categoryId : Text) : async [Product] {
    switch (catalogEntries.get(categoryId)) {
      case (null) {
        Runtime.trap("Category not found");
      };
      case (?entry) {
        entry.products;
      };
    };
  };
};

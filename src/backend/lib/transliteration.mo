import Types "../types/transliteration";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

module {
  public type Rule = Types.Rule;

  /// Transliterate Rumi text to Jawi using custom rules first, then built-in phonetic rules.
  public func transliterate(text : Text, customRules : List.List<Rule>) : Text {
    Runtime.trap("not implemented");
  };

  /// Add a new custom rule; returns the assigned id.
  public func addRule(rules : List.List<Rule>, nextId : Nat, rumi : Text, jawi : Text) : Rule {
    Runtime.trap("not implemented");
  };

  /// Update an existing rule by id; returns updated rule or null if not found.
  public func updateRule(rules : List.List<Rule>, id : Nat, rumi : Text, jawi : Text) : ?Rule {
    Runtime.trap("not implemented");
  };

  /// Delete a rule by id; returns true if removed.
  public func deleteRule(rules : List.List<Rule>, id : Nat) : Bool {
    Runtime.trap("not implemented");
  };

  /// Return all custom rules as an immutable array.
  public func listRules(rules : List.List<Rule>) : [Rule] {
    Runtime.trap("not implemented");
  };
};

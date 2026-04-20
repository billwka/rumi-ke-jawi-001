import Types "../types/transliteration";
import TransliterationLib "../lib/transliteration";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

mixin (
  customRules : List.List<Types.Rule>,
) {
  var nextRuleId : Nat = 1;
  /// Convert Rumi input text to Jawi script.
  public query func transliterate(text : Text) : async Text {
    Runtime.trap("not implemented");
  };

  /// Add a new custom transliteration rule.
  public func addRule(rumi : Text, jawi : Text) : async Types.Rule {
    Runtime.trap("not implemented");
  };

  /// Update an existing custom rule by id.
  public func updateRule(id : Nat, rumi : Text, jawi : Text) : async ?Types.Rule {
    Runtime.trap("not implemented");
  };

  /// Delete a custom rule by id.
  public func deleteRule(id : Nat) : async Bool {
    Runtime.trap("not implemented");
  };

  /// List all custom transliteration rules.
  public query func listRules() : async [Types.Rule] {
    Runtime.trap("not implemented");
  };
};

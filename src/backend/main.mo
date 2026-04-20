import Types "types/transliteration";
import TransliterationMixin "mixins/transliteration-api";
import List "mo:core/List";

actor {
  let customRules = List.empty<Types.Rule>();

  include TransliterationMixin(customRules);
};

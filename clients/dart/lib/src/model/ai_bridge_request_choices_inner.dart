//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'ai_bridge_request_choices_inner.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class AiBridgeRequestChoicesInner {
  /// Returns a new [AiBridgeRequestChoicesInner] instance.
  AiBridgeRequestChoicesInner({

    required  this.ref,

    required  this.kind,
  });

  @JsonKey(

    name: r'ref',
    required: true,
    includeIfNull: false,
  )


  final String ref;



  @JsonKey(

    name: r'kind',
    required: true,
    includeIfNull: false,
  )


  final AiBridgeRequestChoicesInnerKindEnum kind;





    @override
    bool operator ==(Object other) => identical(this, other) || other is AiBridgeRequestChoicesInner &&
      other.ref == ref &&
      other.kind == kind;

    @override
    int get hashCode =>
        ref.hashCode +
        kind.hashCode;

  factory AiBridgeRequestChoicesInner.fromJson(Map<String, dynamic> json) => _$AiBridgeRequestChoicesInnerFromJson(json);

  Map<String, dynamic> toJson() => _$AiBridgeRequestChoicesInnerToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum AiBridgeRequestChoicesInnerKindEnum {
@JsonValue(r'clinic')
clinic(r'clinic'),
@JsonValue(r'slot')
slot(r'slot'),
@JsonValue(r'source')
source_(r'source');

const AiBridgeRequestChoicesInnerKindEnum(this.value);

final String value;

@override
String toString() => value;
}

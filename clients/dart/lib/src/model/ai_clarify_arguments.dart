//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'ai_clarify_arguments.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class AiClarifyArguments {
  /// Returns a new [AiClarifyArguments] instance.
  AiClarifyArguments({

    required  this.field,
  });

  @JsonKey(

    name: r'field',
    required: true,
    includeIfNull: false,
  )


  final AiClarifyArgumentsFieldEnum field;





    @override
    bool operator ==(Object other) => identical(this, other) || other is AiClarifyArguments &&
      other.field == field;

    @override
    int get hashCode =>
        field.hashCode;

  factory AiClarifyArguments.fromJson(Map<String, dynamic> json) => _$AiClarifyArgumentsFromJson(json);

  Map<String, dynamic> toJson() => _$AiClarifyArgumentsToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum AiClarifyArgumentsFieldEnum {
@JsonValue(r'clinic')
clinic(r'clinic'),
@JsonValue(r'service')
service(r'service'),
@JsonValue(r'time')
time(r'time');

const AiClarifyArgumentsFieldEnum(this.value);

final String value;

@override
String toString() => value;
}

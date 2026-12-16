//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'ai_tool_arguments.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class AiToolArguments {
  /// Returns a new [AiToolArguments] instance.
  AiToolArguments({

     this.field,

     this.clinicRef,

     this.slotRef,

     this.day,

     this.sourceRef,
  });

  @JsonKey(

    name: r'field',
    required: false,
    includeIfNull: false,
  )


  final AiToolArgumentsFieldEnum? field;



  @JsonKey(

    name: r'clinicRef',
    required: false,
    includeIfNull: false,
  )


  final String? clinicRef;



  @JsonKey(

    name: r'slotRef',
    required: false,
    includeIfNull: false,
  )


  final String? slotRef;



  @JsonKey(

    name: r'day',
    required: false,
    includeIfNull: false,
  )


  final String? day;



  @JsonKey(

    name: r'sourceRef',
    required: false,
    includeIfNull: false,
  )


  final String? sourceRef;





    @override
    bool operator ==(Object other) => identical(this, other) || other is AiToolArguments &&
      other.field == field &&
      other.clinicRef == clinicRef &&
      other.slotRef == slotRef &&
      other.day == day &&
      other.sourceRef == sourceRef;

    @override
    int get hashCode =>
        field.hashCode +
        clinicRef.hashCode +
        slotRef.hashCode +
        day.hashCode +
        sourceRef.hashCode;

  factory AiToolArguments.fromJson(Map<String, dynamic> json) => _$AiToolArgumentsFromJson(json);

  Map<String, dynamic> toJson() => _$AiToolArgumentsToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum AiToolArgumentsFieldEnum {
@JsonValue(r'clinic')
clinic(r'clinic'),
@JsonValue(r'service')
service(r'service'),
@JsonValue(r'time')
time(r'time');

const AiToolArgumentsFieldEnum(this.value);

final String value;

@override
String toString() => value;
}

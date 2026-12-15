//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'ai_find_slots_arguments.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class AiFindSlotsArguments {
  /// Returns a new [AiFindSlotsArguments] instance.
  AiFindSlotsArguments({

    required  this.clinicRef,
  });

  @JsonKey(

    name: r'clinicRef',
    required: true,
    includeIfNull: false,
  )


  final String clinicRef;





    @override
    bool operator ==(Object other) => identical(this, other) || other is AiFindSlotsArguments &&
      other.clinicRef == clinicRef;

    @override
    int get hashCode =>
        clinicRef.hashCode;

  factory AiFindSlotsArguments.fromJson(Map<String, dynamic> json) => _$AiFindSlotsArgumentsFromJson(json);

  Map<String, dynamic> toJson() => _$AiFindSlotsArgumentsToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

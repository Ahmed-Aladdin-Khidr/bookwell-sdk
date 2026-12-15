//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'ai_prepare_booking_arguments.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class AiPrepareBookingArguments {
  /// Returns a new [AiPrepareBookingArguments] instance.
  AiPrepareBookingArguments({

    required  this.slotRef,
  });

  @JsonKey(

    name: r'slotRef',
    required: true,
    includeIfNull: false,
  )


  final String slotRef;





    @override
    bool operator ==(Object other) => identical(this, other) || other is AiPrepareBookingArguments &&
      other.slotRef == slotRef;

    @override
    int get hashCode =>
        slotRef.hashCode;

  factory AiPrepareBookingArguments.fromJson(Map<String, dynamic> json) => _$AiPrepareBookingArgumentsFromJson(json);

  Map<String, dynamic> toJson() => _$AiPrepareBookingArgumentsToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

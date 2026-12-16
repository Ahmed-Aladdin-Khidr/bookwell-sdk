//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'booking_confirmation.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class BookingConfirmation {
  /// Returns a new [BookingConfirmation] instance.
  BookingConfirmation({

    required  this.confirmBooking,

    required  this.requestId,
  });

  @JsonKey(

    name: r'confirmBooking',
    required: true,
    includeIfNull: false,
  )


  final bool confirmBooking;



  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;





    @override
    bool operator ==(Object other) => identical(this, other) || other is BookingConfirmation &&
      other.confirmBooking == confirmBooking &&
      other.requestId == requestId;

    @override
    int get hashCode =>
        confirmBooking.hashCode +
        requestId.hashCode;

  factory BookingConfirmation.fromJson(Map<String, dynamic> json) => _$BookingConfirmationFromJson(json);

  Map<String, dynamic> toJson() => _$BookingConfirmationToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

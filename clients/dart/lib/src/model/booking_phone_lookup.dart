//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'booking_phone_lookup.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class BookingPhoneLookup {
  /// Returns a new [BookingPhoneLookup] instance.
  BookingPhoneLookup({

    required  this.phone,
  });

      /// Private clinic contact, never AI context or analytics. No SMS ownership verification in early access.
  @JsonKey(

    name: r'phone',
    required: true,
    includeIfNull: false,
  )


  final String phone;





    @override
    bool operator ==(Object other) => identical(this, other) || other is BookingPhoneLookup &&
      other.phone == phone;

    @override
    int get hashCode =>
        phone.hashCode;

  factory BookingPhoneLookup.fromJson(Map<String, dynamic> json) => _$BookingPhoneLookupFromJson(json);

  Map<String, dynamic> toJson() => _$BookingPhoneLookupToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

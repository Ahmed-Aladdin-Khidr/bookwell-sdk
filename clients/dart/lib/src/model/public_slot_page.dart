//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/public_slot.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'public_slot_page.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class PublicSlotPage {
  /// Returns a new [PublicSlotPage] instance.
  PublicSlotPage({

    required  this.slots,

    required  this.nextAfter,
  });

  @JsonKey(

    name: r'slots',
    required: true,
    includeIfNull: false,
  )


  final List<PublicSlot> slots;



  @JsonKey(

    name: r'nextAfter',
    required: true,
    includeIfNull: true,
  )


  final String? nextAfter;





    @override
    bool operator ==(Object other) => identical(this, other) || other is PublicSlotPage &&
      other.slots == slots &&
      other.nextAfter == nextAfter;

    @override
    int get hashCode =>
        slots.hashCode +
        (nextAfter == null ? 0 : nextAfter.hashCode);

  factory PublicSlotPage.fromJson(Map<String, dynamic> json) => _$PublicSlotPageFromJson(json);

  Map<String, dynamic> toJson() => _$PublicSlotPageToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/staff_member.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'staff_page.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class StaffPage {
  /// Returns a new [StaffPage] instance.
  StaffPage({

    required  this.members,

    required  this.nextAfter,
  });

  @JsonKey(

    name: r'members',
    required: true,
    includeIfNull: false,
  )


  final List<StaffMember> members;



  @JsonKey(

    name: r'nextAfter',
    required: true,
    includeIfNull: true,
  )


  final int? nextAfter;





    @override
    bool operator ==(Object other) => identical(this, other) || other is StaffPage &&
      other.members == members &&
      other.nextAfter == nextAfter;

    @override
    int get hashCode =>
        members.hashCode +
        (nextAfter == null ? 0 : nextAfter.hashCode);

  factory StaffPage.fromJson(Map<String, dynamic> json) => _$StaffPageFromJson(json);

  Map<String, dynamic> toJson() => _$StaffPageToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

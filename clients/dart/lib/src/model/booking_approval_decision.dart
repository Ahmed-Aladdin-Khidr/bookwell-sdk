//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'booking_approval_decision.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class BookingApprovalDecision {
  /// Returns a new [BookingApprovalDecision] instance.
  BookingApprovalDecision({

    required  this.decision,

    required  this.requestId,
  });

  @JsonKey(

    name: r'decision',
    required: true,
    includeIfNull: false,
  )


  final BookingApprovalDecisionDecisionEnum decision;



  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;





    @override
    bool operator ==(Object other) => identical(this, other) || other is BookingApprovalDecision &&
      other.decision == decision &&
      other.requestId == requestId;

    @override
    int get hashCode =>
        decision.hashCode +
        requestId.hashCode;

  factory BookingApprovalDecision.fromJson(Map<String, dynamic> json) => _$BookingApprovalDecisionFromJson(json);

  Map<String, dynamic> toJson() => _$BookingApprovalDecisionToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum BookingApprovalDecisionDecisionEnum {
@JsonValue(r'approve')
approve(r'approve'),
@JsonValue(r'reject')
reject(r'reject');

const BookingApprovalDecisionDecisionEnum(this.value);

final String value;

@override
String toString() => value;
}

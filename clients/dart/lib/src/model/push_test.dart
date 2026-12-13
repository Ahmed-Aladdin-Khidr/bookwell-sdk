//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'push_test.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class PushTest {
  /// Returns a new [PushTest] instance.
  PushTest({

    required  this.requestId,

    required  this.confirmTest,
  });

  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;



  @JsonKey(

    name: r'confirmTest',
    required: true,
    includeIfNull: false,
  )


  final bool confirmTest;





    @override
    bool operator ==(Object other) => identical(this, other) || other is PushTest &&
      other.requestId == requestId &&
      other.confirmTest == confirmTest;

    @override
    int get hashCode =>
        requestId.hashCode +
        confirmTest.hashCode;

  factory PushTest.fromJson(Map<String, dynamic> json) => _$PushTestFromJson(json);

  Map<String, dynamic> toJson() => _$PushTestToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

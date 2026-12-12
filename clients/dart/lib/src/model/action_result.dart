//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'action_result.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class ActionResult {
  /// Returns a new [ActionResult] instance.
  ActionResult({

    required  this.done,
  });

  @JsonKey(

    name: r'done',
    required: true,
    includeIfNull: false,
  )


  final bool done;





    @override
    bool operator ==(Object other) => identical(this, other) || other is ActionResult &&
      other.done == done;

    @override
    int get hashCode =>
        done.hashCode;

  factory ActionResult.fromJson(Map<String, dynamic> json) => _$ActionResultFromJson(json);

  Map<String, dynamic> toJson() => _$ActionResultToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

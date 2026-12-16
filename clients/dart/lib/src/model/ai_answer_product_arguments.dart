//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'ai_answer_product_arguments.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class AiAnswerProductArguments {
  /// Returns a new [AiAnswerProductArguments] instance.
  AiAnswerProductArguments({

    required  this.sourceRef,
  });

  @JsonKey(

    name: r'sourceRef',
    required: true,
    includeIfNull: false,
  )


  final String sourceRef;





    @override
    bool operator ==(Object other) => identical(this, other) || other is AiAnswerProductArguments &&
      other.sourceRef == sourceRef;

    @override
    int get hashCode =>
        sourceRef.hashCode;

  factory AiAnswerProductArguments.fromJson(Map<String, dynamic> json) => _$AiAnswerProductArgumentsFromJson(json);

  Map<String, dynamic> toJson() => _$AiAnswerProductArgumentsToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

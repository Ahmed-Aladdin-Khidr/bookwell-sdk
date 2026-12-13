//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'video_end.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class VideoEnd {
  /// Returns a new [VideoEnd] instance.
  VideoEnd({

    required  this.confirmEnd,

    required  this.epoch,
  });

  @JsonKey(

    name: r'confirmEnd',
    required: true,
    includeIfNull: false,
  )


  final bool confirmEnd;



  @JsonKey(

    name: r'epoch',
    required: true,
    includeIfNull: false,
  )


  final String epoch;





    @override
    bool operator ==(Object other) => identical(this, other) || other is VideoEnd &&
      other.confirmEnd == confirmEnd &&
      other.epoch == epoch;

    @override
    int get hashCode =>
        confirmEnd.hashCode +
        epoch.hashCode;

  factory VideoEnd.fromJson(Map<String, dynamic> json) => _$VideoEndFromJson(json);

  Map<String, dynamic> toJson() => _$VideoEndToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

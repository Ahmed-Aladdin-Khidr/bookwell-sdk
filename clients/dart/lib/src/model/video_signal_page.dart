//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/video_signal.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'video_signal_page.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class VideoSignalPage {
  /// Returns a new [VideoSignalPage] instance.
  VideoSignalPage({

    required  this.signals,

    required  this.nextAfter,

    required  this.generatedAt,
  });

  @JsonKey(

    name: r'signals',
    required: true,
    includeIfNull: false,
  )


  final List<VideoSignal> signals;



          // minimum: 0
          // maximum: 9007199254740991
  @JsonKey(

    name: r'nextAfter',
    required: true,
    includeIfNull: false,
  )


  final int nextAfter;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'generatedAt',
    required: true,
    includeIfNull: false,
  )


  final int generatedAt;





    @override
    bool operator ==(Object other) => identical(this, other) || other is VideoSignalPage &&
      other.signals == signals &&
      other.nextAfter == nextAfter &&
      other.generatedAt == generatedAt;

    @override
    int get hashCode =>
        signals.hashCode +
        nextAfter.hashCode +
        generatedAt.hashCode;

  factory VideoSignalPage.fromJson(Map<String, dynamic> json) => _$VideoSignalPageFromJson(json);

  Map<String, dynamic> toJson() => _$VideoSignalPageToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

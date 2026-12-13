//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'video_signal_receipt.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class VideoSignalReceipt {
  /// Returns a new [VideoSignalReceipt] instance.
  VideoSignalReceipt({

    required  this.id,

    required  this.clientId,

    required  this.epoch,
  });

          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'id',
    required: true,
    includeIfNull: false,
  )


  final int id;



  @JsonKey(

    name: r'clientId',
    required: true,
    includeIfNull: false,
  )


  final String clientId;



  @JsonKey(

    name: r'epoch',
    required: true,
    includeIfNull: false,
  )


  final String epoch;





    @override
    bool operator ==(Object other) => identical(this, other) || other is VideoSignalReceipt &&
      other.id == id &&
      other.clientId == clientId &&
      other.epoch == epoch;

    @override
    int get hashCode =>
        id.hashCode +
        clientId.hashCode +
        epoch.hashCode;

  factory VideoSignalReceipt.fromJson(Map<String, dynamic> json) => _$VideoSignalReceiptFromJson(json);

  Map<String, dynamic> toJson() => _$VideoSignalReceiptToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

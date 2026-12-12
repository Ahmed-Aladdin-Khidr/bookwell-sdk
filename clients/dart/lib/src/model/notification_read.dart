//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'notification_read.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class NotificationRead {
  /// Returns a new [NotificationRead] instance.
  NotificationRead({

    required  this.confirmRead,
  });

  @JsonKey(

    name: r'confirmRead',
    required: true,
    includeIfNull: false,
  )


  final bool confirmRead;





    @override
    bool operator ==(Object other) => identical(this, other) || other is NotificationRead &&
      other.confirmRead == confirmRead;

    @override
    int get hashCode =>
        confirmRead.hashCode;

  factory NotificationRead.fromJson(Map<String, dynamic> json) => _$NotificationReadFromJson(json);

  Map<String, dynamic> toJson() => _$NotificationReadToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

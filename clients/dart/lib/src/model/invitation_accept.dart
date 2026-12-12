//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'invitation_accept.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class InvitationAccept {
  /// Returns a new [InvitationAccept] instance.
  InvitationAccept({

    required  this.token,
  });

      /// Private invitation secret. Never put in analytics or request URLs.
  @JsonKey(

    name: r'token',
    required: true,
    includeIfNull: false,
  )


  final String token;





    @override
    bool operator ==(Object other) => identical(this, other) || other is InvitationAccept &&
      other.token == token;

    @override
    int get hashCode =>
        token.hashCode;

  factory InvitationAccept.fromJson(Map<String, dynamic> json) => _$InvitationAcceptFromJson(json);

  Map<String, dynamic> toJson() => _$InvitationAcceptToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

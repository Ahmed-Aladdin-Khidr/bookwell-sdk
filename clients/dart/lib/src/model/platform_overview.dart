//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'platform_overview.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class PlatformOverview {
  /// Returns a new [PlatformOverview] instance.
  PlatformOverview({

    required  this.registeredAccounts,

    required  this.clinics,

    required  this.publishedClinics,

    required  this.pausedClinics,

    required  this.scheduledAppointments,

    required  this.checkedInAppointments,

    required  this.usageEventsLast24Hours,

    required  this.generatedAt,
  });

          // minimum: 0
          // maximum: 9007199254740991
  @JsonKey(

    name: r'registeredAccounts',
    required: true,
    includeIfNull: false,
  )


  final int registeredAccounts;



          // minimum: 0
          // maximum: 9007199254740991
  @JsonKey(

    name: r'clinics',
    required: true,
    includeIfNull: false,
  )


  final int clinics;



          // minimum: 0
          // maximum: 9007199254740991
  @JsonKey(

    name: r'publishedClinics',
    required: true,
    includeIfNull: false,
  )


  final int publishedClinics;



          // minimum: 0
          // maximum: 9007199254740991
  @JsonKey(

    name: r'pausedClinics',
    required: true,
    includeIfNull: false,
  )


  final int pausedClinics;



          // minimum: 0
          // maximum: 9007199254740991
  @JsonKey(

    name: r'scheduledAppointments',
    required: true,
    includeIfNull: false,
  )


  final int scheduledAppointments;



          // minimum: 0
          // maximum: 9007199254740991
  @JsonKey(

    name: r'checkedInAppointments',
    required: true,
    includeIfNull: false,
  )


  final int checkedInAppointments;



          // minimum: 0
          // maximum: 9007199254740991
  @JsonKey(

    name: r'usageEventsLast24Hours',
    required: true,
    includeIfNull: false,
  )


  final int usageEventsLast24Hours;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'generatedAt',
    required: true,
    includeIfNull: false,
  )


  final int generatedAt;





    @override
    bool operator ==(Object other) => identical(this, other) || other is PlatformOverview &&
      other.registeredAccounts == registeredAccounts &&
      other.clinics == clinics &&
      other.publishedClinics == publishedClinics &&
      other.pausedClinics == pausedClinics &&
      other.scheduledAppointments == scheduledAppointments &&
      other.checkedInAppointments == checkedInAppointments &&
      other.usageEventsLast24Hours == usageEventsLast24Hours &&
      other.generatedAt == generatedAt;

    @override
    int get hashCode =>
        registeredAccounts.hashCode +
        clinics.hashCode +
        publishedClinics.hashCode +
        pausedClinics.hashCode +
        scheduledAppointments.hashCode +
        checkedInAppointments.hashCode +
        usageEventsLast24Hours.hashCode +
        generatedAt.hashCode;

  factory PlatformOverview.fromJson(Map<String, dynamic> json) => _$PlatformOverviewFromJson(json);

  Map<String, dynamic> toJson() => _$PlatformOverviewToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

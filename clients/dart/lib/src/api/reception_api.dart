// ignore_for_file: unused_import
//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//
import 'dart:async';

import 'dart:convert';
import 'package:bookwell_sdk/src/deserialize.dart';
import 'package:dio/dio.dart';

import 'package:bookwell_sdk/src/model/api_error.dart';
import 'package:bookwell_sdk/src/model/booking_approval_decision.dart';
import 'package:bookwell_sdk/src/model/check_in_confirmation.dart';
import 'package:bookwell_sdk/src/model/staff_appointment.dart';
import 'package:bookwell_sdk/src/model/staff_appointment_page.dart';

class ReceptionApi {

  final Dio _dio;

  const ReceptionApi(this._dio);

  /// confirmAppointmentCheckIn
  /// Receptionist or owner confirms physical patient presence on the appointment&#39;s clinic-local day. A prior patient arrival request is helpful but not required. Only scheduled clinic appointments can become checked_in. Repeating check-in keeps the first timestamp. The write rechecks staff membership, patient revocation and practitioner assignment. Clients never submit patient identity, workflow status or check-in timestamps. Video admission is separate.
  ///
  /// Parameters:
  /// * [clinicId]
  /// * [appointmentId]
  /// * [checkInConfirmation]
  /// * [cancelToken] - A [CancelToken] that can be used to cancel the operation
  /// * [headers] - Can be used to add additional headers to the request
  /// * [extras] - Can be used to add flags to the request
  /// * [validateStatus] - A [ValidateStatus] callback that can be used to determine request success based on the HTTP status of the response
  /// * [onSendProgress] - A [ProgressCallback] that can be used to get the send progress
  /// * [onReceiveProgress] - A [ProgressCallback] that can be used to get the receive progress
  ///
  /// Returns a [Future] containing a [Response] with a [StaffAppointment] as data
  /// Throws [DioException] if API call or serialization fails
  Future<Response<StaffAppointment>> confirmAppointmentCheckIn({
    required int clinicId,
    required String appointmentId,
    required CheckInConfirmation checkInConfirmation,
    CancelToken? cancelToken,
    Map<String, dynamic>? headers,
    Map<String, dynamic>? extra,
    ValidateStatus? validateStatus,
    ProgressCallback? onSendProgress,
    ProgressCallback? onReceiveProgress,
  }) async {
    final _path = r'/clinics/{clinicId}/appointments/{appointmentId}/check-in'.replaceAll('{' r'clinicId' '}', Uri.encodeComponent(clinicId.toString()),).replaceAll('{' r'appointmentId' '}', Uri.encodeComponent(appointmentId.toString()),);
    final _options = Options(
      method: r'POST',
      headers: <String, dynamic>{
        ...?headers,
      },
      extra: <String, dynamic>{
        'secure': <Map<String, String>>[
          {
            'type': 'http',
            'scheme': 'bearer',
            'name': 'FirebaseBearer',
          },
        ],
        ...?extra,
      },
      contentType: 'application/json',
      validateStatus: validateStatus,
    );

    dynamic _bodyData;

    try {
      _bodyData = jsonEncode(checkInConfirmation);

    } catch(error, stackTrace) {
      throw DioException(
         requestOptions: _options.compose(
          _dio.options,
          _path,
        ),
        type: DioExceptionType.unknown,
        error: error,
        stackTrace: stackTrace,
      );
    }

    final _response = await _dio.request<Object>(
      _path,
      data: _bodyData,
      options: _options,
      cancelToken: cancelToken,
      onSendProgress: onSendProgress,
      onReceiveProgress: onReceiveProgress,
    );

    StaffAppointment? _responseData;

    try {
final rawData = _response.data;
_responseData = rawData == null ? null : deserialize<StaffAppointment, StaffAppointment>(rawData, 'StaffAppointment', growable: true);

    } catch (error, stackTrace) {
      throw DioException(
        requestOptions: _response.requestOptions,
        response: _response,
        type: DioExceptionType.unknown,
        error: error,
        stackTrace: stackTrace,
      );
    }

    return Response<StaffAppointment>(
      data: _responseData,
      headers: _response.headers,
      isRedirect: _response.isRedirect,
      requestOptions: _response.requestOptions,
      redirects: _response.redirects,
      statusCode: _response.statusCode,
      statusMessage: _response.statusMessage,
      extra: _response.extra,
    );
  }

  /// decideAppointmentBooking
  /// Current clinic owner or office assistant (the receptionist permission role) approves or rejects a pending patient booking request. Patient, another clinic and practitioner-only access cannot decide. Approval creates scheduled; rejection releases the slot. The first decision is retained and conflicting or stale decisions fail. Current identity, membership, clinic and appointment state are rechecked atomically. This is distinct from physical check-in and is never an AI tool or autonomous proposal action.
  ///
  /// Parameters:
  /// * [clinicId]
  /// * [appointmentId]
  /// * [bookingApprovalDecision]
  /// * [cancelToken] - A [CancelToken] that can be used to cancel the operation
  /// * [headers] - Can be used to add additional headers to the request
  /// * [extras] - Can be used to add flags to the request
  /// * [validateStatus] - A [ValidateStatus] callback that can be used to determine request success based on the HTTP status of the response
  /// * [onSendProgress] - A [ProgressCallback] that can be used to get the send progress
  /// * [onReceiveProgress] - A [ProgressCallback] that can be used to get the receive progress
  ///
  /// Returns a [Future] containing a [Response] with a [StaffAppointment] as data
  /// Throws [DioException] if API call or serialization fails
  Future<Response<StaffAppointment>> decideAppointmentBooking({
    required int clinicId,
    required String appointmentId,
    required BookingApprovalDecision bookingApprovalDecision,
    CancelToken? cancelToken,
    Map<String, dynamic>? headers,
    Map<String, dynamic>? extra,
    ValidateStatus? validateStatus,
    ProgressCallback? onSendProgress,
    ProgressCallback? onReceiveProgress,
  }) async {
    final _path = r'/clinics/{clinicId}/appointments/{appointmentId}/approval'.replaceAll('{' r'clinicId' '}', Uri.encodeComponent(clinicId.toString()),).replaceAll('{' r'appointmentId' '}', Uri.encodeComponent(appointmentId.toString()),);
    final _options = Options(
      method: r'POST',
      headers: <String, dynamic>{
        ...?headers,
      },
      extra: <String, dynamic>{
        'secure': <Map<String, String>>[
          {
            'type': 'http',
            'scheme': 'bearer',
            'name': 'FirebaseBearer',
          },
        ],
        ...?extra,
      },
      contentType: 'application/json',
      validateStatus: validateStatus,
    );

    dynamic _bodyData;

    try {
      _bodyData = jsonEncode(bookingApprovalDecision);

    } catch(error, stackTrace) {
      throw DioException(
         requestOptions: _options.compose(
          _dio.options,
          _path,
        ),
        type: DioExceptionType.unknown,
        error: error,
        stackTrace: stackTrace,
      );
    }

    final _response = await _dio.request<Object>(
      _path,
      data: _bodyData,
      options: _options,
      cancelToken: cancelToken,
      onSendProgress: onSendProgress,
      onReceiveProgress: onReceiveProgress,
    );

    StaffAppointment? _responseData;

    try {
final rawData = _response.data;
_responseData = rawData == null ? null : deserialize<StaffAppointment, StaffAppointment>(rawData, 'StaffAppointment', growable: true);

    } catch (error, stackTrace) {
      throw DioException(
        requestOptions: _response.requestOptions,
        response: _response,
        type: DioExceptionType.unknown,
        error: error,
        stackTrace: stackTrace,
      );
    }

    return Response<StaffAppointment>(
      data: _responseData,
      headers: _response.headers,
      isRedirect: _response.isRedirect,
      requestOptions: _response.requestOptions,
      redirects: _response.redirects,
      statusCode: _response.statusCode,
      statusMessage: _response.statusMessage,
      extra: _response.extra,
    );
  }

  /// getClinicAppointment
  /// Reauthorize one private appointment when opening a notification or clinic context. Current owner/reception can read clinic appointments; other current practitioners only their assigned appointments. Patient contacts remain private and deleted patients are excluded. Recheck live membership, identity and assignment before returning the projection. Publication withdrawal/platform pause does not erase existing care access. Owning a notification or supplying its IDs never grants appointment access. Another clinic, offboarding or reassignment returns403/404. No patient data is cached on disk or sent to analytics.
  ///
  /// Parameters:
  /// * [clinicId]
  /// * [appointmentId]
  /// * [cancelToken] - A [CancelToken] that can be used to cancel the operation
  /// * [headers] - Can be used to add additional headers to the request
  /// * [extras] - Can be used to add flags to the request
  /// * [validateStatus] - A [ValidateStatus] callback that can be used to determine request success based on the HTTP status of the response
  /// * [onSendProgress] - A [ProgressCallback] that can be used to get the send progress
  /// * [onReceiveProgress] - A [ProgressCallback] that can be used to get the receive progress
  ///
  /// Returns a [Future] containing a [Response] with a [StaffAppointment] as data
  /// Throws [DioException] if API call or serialization fails
  Future<Response<StaffAppointment>> getClinicAppointment({
    required int clinicId,
    required String appointmentId,
    CancelToken? cancelToken,
    Map<String, dynamic>? headers,
    Map<String, dynamic>? extra,
    ValidateStatus? validateStatus,
    ProgressCallback? onSendProgress,
    ProgressCallback? onReceiveProgress,
  }) async {
    final _path = r'/clinics/{clinicId}/appointments/{appointmentId}'.replaceAll('{' r'clinicId' '}', Uri.encodeComponent(clinicId.toString()),).replaceAll('{' r'appointmentId' '}', Uri.encodeComponent(appointmentId.toString()),);
    final _options = Options(
      method: r'GET',
      headers: <String, dynamic>{
        ...?headers,
      },
      extra: <String, dynamic>{
        'secure': <Map<String, String>>[
          {
            'type': 'http',
            'scheme': 'bearer',
            'name': 'FirebaseBearer',
          },
        ],
        ...?extra,
      },
      validateStatus: validateStatus,
    );

    final _response = await _dio.request<Object>(
      _path,
      options: _options,
      cancelToken: cancelToken,
      onSendProgress: onSendProgress,
      onReceiveProgress: onReceiveProgress,
    );

    StaffAppointment? _responseData;

    try {
final rawData = _response.data;
_responseData = rawData == null ? null : deserialize<StaffAppointment, StaffAppointment>(rawData, 'StaffAppointment', growable: true);

    } catch (error, stackTrace) {
      throw DioException(
        requestOptions: _response.requestOptions,
        response: _response,
        type: DioExceptionType.unknown,
        error: error,
        stackTrace: stackTrace,
      );
    }

    return Response<StaffAppointment>(
      data: _responseData,
      headers: _response.headers,
      isRedirect: _response.isRedirect,
      requestOptions: _response.requestOptions,
      redirects: _response.redirects,
      statusCode: _response.statusCode,
      statusMessage: _response.statusMessage,
      extra: _response.extra,
    );
  }

  /// getClinicAppointments
  /// Private clinic schedule: owners and receptionists see the clinic; practitioners see only their own appointments. Patients and outsiders are denied. Patient contact details must never enter public availability or queue projections. Client UTC boundaries represent a selected clinic-local day; the server bounds the interval to seven days.
  ///
  /// Parameters:
  /// * [clinicId]
  /// * [from]
  /// * [until]
  /// * [after]
  /// * [limit]
  /// * [cancelToken] - A [CancelToken] that can be used to cancel the operation
  /// * [headers] - Can be used to add additional headers to the request
  /// * [extras] - Can be used to add flags to the request
  /// * [validateStatus] - A [ValidateStatus] callback that can be used to determine request success based on the HTTP status of the response
  /// * [onSendProgress] - A [ProgressCallback] that can be used to get the send progress
  /// * [onReceiveProgress] - A [ProgressCallback] that can be used to get the receive progress
  ///
  /// Returns a [Future] containing a [Response] with a [StaffAppointmentPage] as data
  /// Throws [DioException] if API call or serialization fails
  Future<Response<StaffAppointmentPage>> getClinicAppointments({
    required int clinicId,
    required int from,
    required int until,
    String? after,
    int? limit = 20,
    CancelToken? cancelToken,
    Map<String, dynamic>? headers,
    Map<String, dynamic>? extra,
    ValidateStatus? validateStatus,
    ProgressCallback? onSendProgress,
    ProgressCallback? onReceiveProgress,
  }) async {
    final _path = r'/clinics/{clinicId}/appointments'.replaceAll('{' r'clinicId' '}', Uri.encodeComponent(clinicId.toString()),);
    final _options = Options(
      method: r'GET',
      headers: <String, dynamic>{
        ...?headers,
      },
      extra: <String, dynamic>{
        'secure': <Map<String, String>>[
          {
            'type': 'http',
            'scheme': 'bearer',
            'name': 'FirebaseBearer',
          },
        ],
        ...?extra,
      },
      validateStatus: validateStatus,
    );

    final _queryParameters = <String, dynamic>{
      r'from': from,
      r'until': until,
      if (after != null) r'after': after,
      if (limit != null) r'limit': limit,
    };

    final _response = await _dio.request<Object>(
      _path,
      options: _options,
      queryParameters: _queryParameters,
      cancelToken: cancelToken,
      onSendProgress: onSendProgress,
      onReceiveProgress: onReceiveProgress,
    );

    StaffAppointmentPage? _responseData;

    try {
final rawData = _response.data;
_responseData = rawData == null ? null : deserialize<StaffAppointmentPage, StaffAppointmentPage>(rawData, 'StaffAppointmentPage', growable: true);

    } catch (error, stackTrace) {
      throw DioException(
        requestOptions: _response.requestOptions,
        response: _response,
        type: DioExceptionType.unknown,
        error: error,
        stackTrace: stackTrace,
      );
    }

    return Response<StaffAppointmentPage>(
      data: _responseData,
      headers: _response.headers,
      isRedirect: _response.isRedirect,
      requestOptions: _response.requestOptions,
      redirects: _response.redirects,
      statusCode: _response.statusCode,
      statusMessage: _response.statusMessage,
      extra: _response.extra,
    );
  }

}

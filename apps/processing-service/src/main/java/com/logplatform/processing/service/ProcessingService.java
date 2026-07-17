package com.logplatform.processing.service;

import com.logplatform.common.dto.LogRequest;

public interface ProcessingService {

    void process(LogRequest request);

}

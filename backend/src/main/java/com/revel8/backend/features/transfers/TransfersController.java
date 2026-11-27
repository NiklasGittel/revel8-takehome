package com.revel8.backend.features.transfers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/transfer")
public class TransfersController {

    private final TransferService transferService;

    public TransfersController(TransferService transferService) {
        this.transferService = transferService;
    }

    @PostMapping()
    public ResponseEntity<TransferResponse> transfer(@RequestBody @Valid TransferRequest req) {
        transferService.executeTransfer(req.fromAccountId(), req.toAccountId(), req.amount());

        return ResponseEntity.ok().build();
    }
}
